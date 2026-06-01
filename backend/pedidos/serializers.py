from rest_framework import serializers
from .models import Pedido, PedidoItem
from productos.serializers import ProductoSerializer

class PedidoItemSerializer(serializers.ModelSerializer):
    producto_info = ProductoSerializer(source='producto', read_only=True)
    
    class Meta:
        model = PedidoItem
        fields = ['id', 'producto', 'producto_info', 'nombre_producto', 'precio_unitario', 'cantidad', 'subtotal']

class PedidoSerializer(serializers.ModelSerializer):
    items = PedidoItemSerializer(many=True, read_only=True)
    usuario_nombre = serializers.ReadOnlyField(source='usuario.username')
    
    class Meta:
        model = Pedido
        fields = ['id', 'usuario', 'usuario_nombre', 'fecha', 'total', 'estado', 
                  'direccion', 'telefono', 'notas', 'metodo_pago', 'pagado', 
                  'fecha_pago', 'items']