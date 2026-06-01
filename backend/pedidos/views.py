from django.shortcuts import render
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from rest_framework import status
from django.utils import timezone
from .models import Pedido, PedidoItem
from .serializers import PedidoSerializer
from carrito.models import Carrito

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def crear_pedido(request):
    """Convierte el carrito actual en un pedido"""
    try:
        carrito = request.user.carrito
    except Carrito.DoesNotExist:
        return Response({'error': 'Carrito vacío'}, status=status.HTTP_400_BAD_REQUEST)
    
    items = carrito.items.all()
    if not items:
        return Response({'error': 'No hay productos en el carrito'}, status=status.HTTP_400_BAD_REQUEST)
    
    # Crear pedido
    pedido = Pedido.objects.create(
        usuario=request.user,
        total=carrito.total(),
        direccion=request.data.get('direccion', ''),
        telefono=request.data.get('telefono', request.user.telefono or ''),
        notas=request.data.get('notas', ''),
        metodo_pago=request.data.get('metodo_pago', 'efectivo')
    )
    
    # Crear items del pedido
    for item in items:
        PedidoItem.objects.create(
            pedido=pedido,
            producto=item.producto,
            nombre_producto=item.producto.nombre,
            precio_unitario=item.producto.precio,
            cantidad=item.cantidad
        )
    
    # Vaciar carrito
    items.delete()
    
    return Response(PedidoSerializer(pedido).data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mis_pedidos(request):
    """Obtener pedidos del usuario actual"""
    pedidos = Pedido.objects.filter(usuario=request.user)
    serializer = PedidoSerializer(pedidos, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def todos_pedidos(request):
    """Admin: Ver todos los pedidos"""
    pedidos = Pedido.objects.all()
    serializer = PedidoSerializer(pedidos, many=True)
    return Response(serializer.data)


@api_view(['PUT'])
@permission_classes([IsAdminUser])
def actualizar_estado(request, pedido_id):
    """Admin: Actualizar estado del pedido"""
    pedido = get_object_or_404(Pedido, id=pedido_id)
    nuevo_estado = request.data.get('estado')
    
    if nuevo_estado in dict(Pedido.ESTADO_CHOICES):
        pedido.estado = nuevo_estado
        if nuevo_estado == 'entregado':
            pedido.pagado = True
            pedido.fecha_pago = timezone.now()
        pedido.save()
        return Response(PedidoSerializer(pedido).data)
    
    return Response({'error': 'Estado inválido'}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
@permission_classes([IsAdminUser])
def marcar_pagado(request, pedido_id):
    """Admin: Marcar pedido como pagado"""
    pedido = get_object_or_404(Pedido, id=pedido_id)
    pedido.pagado = True
    pedido.fecha_pago = timezone.now()
    pedido.save()
    return Response(PedidoSerializer(pedido).data)

# Create your views here.
