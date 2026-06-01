from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenRefreshView
from django.contrib.auth import authenticate
from .models import Usuario
from .serializers import UsuarioSerializer
from productos.models import Producto
from productos.serializers import ProductoSerializer
from carrito.models import Carrito, CarritoItem
from carrito.serializers import CarritoSerializer, CarritoItemSerializer
from comentarios.models import Comentario
from comentarios.serializers import ComentarioSerializer


# ========== AUTENTICACIÓN ==========
@api_view(['POST'])
@permission_classes([AllowAny])
def registrar(request):
    serializer = UsuarioSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'message': 'Usuario creado exitosamente',
            'user': serializer.data,
            'access': str(refresh.access_token),
            'refresh': str(refresh)
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(username=username, password=password)
    
    if user:
        if not user.is_active:
            return Response({'error': 'Usuario inhabilitado'}, status=status.HTTP_403_FORBIDDEN)
        
        refresh = RefreshToken.for_user(user)
        serializer = UsuarioSerializer(user)
        return Response({
            'message': 'Login exitoso',
            'user': serializer.data,
            'access': str(refresh.access_token),
            'refresh': str(refresh)
        })
    return Response({'error': 'Credenciales inválidas'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):
    try:
        refresh_token = request.data.get('refresh')
        token = RefreshToken(refresh_token)
        token.blacklist()
        return Response({'message': 'Logout exitoso'})
    except:
        return Response({'error': 'Token inválido'}, status=status.HTTP_400_BAD_REQUEST)

# ========== DASHBOARD USUARIO ==========
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_usuario(request):
    user = request.user
    carrito, _ = Carrito.objects.get_or_create(usuario=user)
    comentarios = Comentario.objects.filter(usuario=user)
    
    return Response({
        'usuario': UsuarioSerializer(user).data,
        'carrito': CarritoSerializer(carrito).data,
        'mis_comentarios': ComentarioSerializer(comentarios, many=True).data
    })

# ========== DASHBOARD ADMIN ==========
@api_view(['GET'])
@permission_classes([IsAdminUser])
def dashboard_admin(request):
    usuarios = Usuario.objects.all()
    productos = Producto.objects.all()
    productos_agotados = Producto.objects.filter(stock=0, disponible=True)
    comentarios = Comentario.objects.all().order_by('-fecha')[:10]
    
    return Response({
        'stats': {
            'total_usuarios': usuarios.count(),
            'total_productos': productos.count(),
            'productos_agotados': productos_agotados.count(),
            'total_comentarios': Comentario.objects.count(),
        },
        'usuarios': UsuarioSerializer(usuarios, many=True).data,
        'productos': ProductoSerializer(productos, many=True).data,
        'productos_agotados': ProductoSerializer(productos_agotados, many=True).data,
        'comentarios_recientes': ComentarioSerializer(comentarios, many=True).data
    })

@api_view(['PATCH'])
@permission_classes([IsAdminUser])
def toggle_usuario(request, id):
    try:
        user = Usuario.objects.get(id=id)
        user.is_active = not user.is_active
        user.save()
        return Response({'message': f'Usuario {"habilitado" if user.is_active else "inhabilitado"}'})
    except Usuario.DoesNotExist:
        return Response({'error': 'Usuario no encontrado'}, status=404)

@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def eliminar_usuario(request, id):
    try:
        user = Usuario.objects.get(id=id)
        user.delete()
        return Response({'message': 'Usuario eliminado'})
    except Usuario.DoesNotExist:
        return Response({'error': 'Usuario no encontrado'}, status=404)

# ========== PRODUCTOS (público) ==========
@api_view(['GET'])
def listar_productos(request):
    productos = Producto.objects.filter(disponible=True)
    serializer = ProductoSerializer(productos, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def productos_por_categoria(request, categoria_slug):
    from productos.models import Categoria
    try:
        categoria = Categoria.objects.get(slug=categoria_slug)
        productos = Producto.objects.filter(categoria=categoria, disponible=True)
        serializer = ProductoSerializer(productos, many=True)
        return Response(serializer.data)
    except Categoria.DoesNotExist:
        return Response({'error': 'Categoría no encontrada'}, status=404)

@api_view(['POST'])
@permission_classes([IsAdminUser])
def crear_producto(request):
    serializer = ProductoSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)

@api_view(['PUT'])
@permission_classes([IsAdminUser])
def actualizar_producto(request, id):
    try:
        producto = Producto.objects.get(id=id)
        serializer = ProductoSerializer(producto, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    except Producto.DoesNotExist:
        return Response({'error': 'Producto no encontrado'}, status=404)

@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def eliminar_producto(request, id):
    try:
        producto = Producto.objects.get(id=id)
        producto.delete()
        return Response({'message': 'Producto eliminado'})
    except Producto.DoesNotExist:
        return Response({'error': 'Producto no encontrado'}, status=404)

# ========== CARRITO ==========
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def ver_carrito(request):
    carrito, _ = Carrito.objects.get_or_create(usuario=request.user)
    serializer = CarritoSerializer(carrito)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def agregar_al_carrito(request):
    producto_id = request.data.get('producto_id')
    cantidad = int(request.data.get('cantidad', 1))
    
    try:
        producto = Producto.objects.get(id=producto_id, disponible=True)
    except Producto.DoesNotExist:
        return Response({'error': 'Producto no disponible'}, status=404)
    
    carrito, _ = Carrito.objects.get_or_create(usuario=request.user)
    item, created = CarritoItem.objects.get_or_create(
        carrito=carrito,
        producto=producto,
        defaults={'cantidad': cantidad}
    )
    if not created:
        item.cantidad += cantidad
        item.save()
    
    return Response({'message': 'Producto agregado al carrito'})

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def eliminar_item_carrito(request, item_id):
    try:
        item = CarritoItem.objects.get(id=item_id, carrito__usuario=request.user)
        item.delete()
        return Response({'message': 'Producto eliminado del carrito'})
    except CarritoItem.DoesNotExist:
        return Response({'error': 'Item no encontrado'}, status=404)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def actualizar_cantidad(request, item_id):
    cantidad = request.data.get('cantidad', 1)
    try:
        item = CarritoItem.objects.get(id=item_id, carrito__usuario=request.user)
        if cantidad <= 0:
            item.delete()
            return Response({'message': 'Producto eliminado'})
        item.cantidad = cantidad
        item.save()
        return Response({'message': 'Cantidad actualizada'})
    except CarritoItem.DoesNotExist:
        return Response({'error': 'Item no encontrado'}, status=404)

# ========== COMENTARIOS ==========
@api_view(['GET'])
def listar_comentarios(request, producto_id):
    comentarios = Comentario.objects.filter(producto_id=producto_id, visible=True)
    serializer = ComentarioSerializer(comentarios, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def crear_comentario(request, producto_id):
    try:
        producto = Producto.objects.get(id=producto_id)
    except Producto.DoesNotExist:
        return Response({'error': 'Producto no encontrado'}, status=404)
    
    data = {
        'producto': producto_id,
        'contenido': request.data.get('contenido'),
        'calificacion': request.data.get('calificacion', 5)
    }
    serializer = ComentarioSerializer(data=data)
    if serializer.is_valid():
        serializer.save(usuario=request.user)
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)

# ========== ESTADÍSTICAS PARA ADMIN (PRODUCTOS MÁS/MENOS VENDIDOS) ==========
@api_view(['GET'])
@permission_classes([IsAdminUser])
def estadisticas_ventas(request):
    """
    Retorna productos más vendidos y menos vendidos basado en todos los items del carrito
    (Para pruebas - en producción deberías usar pedidos)
    """
    from django.db.models import Sum
    
    # Obtener todos los items del carrito (temporal hasta que tengas pedidos)
    items_vendidos = CarritoItem.objects.values('producto_id', 'producto__nombre').annotate(
        total_vendidos=Sum('cantidad')
    ).order_by('-total_vendidos')
    
    # Productos más vendidos (top 5)
    mas_vendidos = []
    for item in items_vendidos[:5]:
        mas_vendidos.append({
            'id': item['producto_id'],
            'nombre': item['producto__nombre'],
            'total_vendidos': item['total_vendidos']
        })
    
    # Productos menos vendidos (bottom 5)
    menos_vendidos = []
    items_con_ventas = list(items_vendidos)
    if len(items_con_ventas) > 0:
        items_ordenados = sorted(items_con_ventas, key=lambda x: x['total_vendidos'])
        for item in items_ordenados[:5]:
            menos_vendidos.append({
                'id': item['producto_id'],
                'nombre': item['producto__nombre'],
                'total_vendidos': item['total_vendidos']
            })
    
    return Response({
        'masVendidos': mas_vendidos,
        'menosVendidos': menos_vendidos
    })

# ========== CRUD PRODUCTOS PARA ADMIN ==========
@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_listar_productos(request):
    """Admin: Listar todos los productos (incluyendo no disponibles)"""
    productos = Producto.objects.all()  # Todos, no solo disponibles
    serializer = ProductoSerializer(productos, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAdminUser])
def admin_crear_producto(request):
    """Admin: Crear producto"""
    serializer = ProductoSerializer(data=request.data)
    if serializer.is_valid():
        producto = serializer.save()
        return Response(ProductoSerializer(producto).data, status=201)
    return Response(serializer.errors, status=400)

@api_view(['PUT'])
@permission_classes([IsAdminUser])
def admin_actualizar_producto(request, id):
    """Admin: Actualizar producto"""
    try:
        producto = Producto.objects.get(id=id)
        serializer = ProductoSerializer(producto, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
    except Producto.DoesNotExist:
        return Response({'error': 'Producto no encontrado'}, status=404)

@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def admin_eliminar_producto(request, id):
    """Admin: Eliminar producto"""
    try:
        producto = Producto.objects.get(id=id)
        producto.delete()
        return Response({'message': 'Producto eliminado exitosamente'})
    except Producto.DoesNotExist:
        return Response({'error': 'Producto no encontrado'}, status=404)

# Create your views here.
