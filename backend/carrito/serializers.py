from rest_framework import serializers
from .models import Carrito, CarritoItem

class CarritoItemSerializer(serializers.ModelSerializer):
    producto_nombre = serializers.ReadOnlyField(source='producto.nombre')
    producto_precio = serializers.ReadOnlyField(source='producto.precio')
    subtotal = serializers.ReadOnlyField()
    
    class Meta:
        model = CarritoItem
        fields = ['id', 'producto', 'producto_nombre', 'producto_precio', 'cantidad', 'subtotal']

class CarritoSerializer(serializers.ModelSerializer):
    items = CarritoItemSerializer(many=True, read_only=True)
    total = serializers.ReadOnlyField()
    
    class Meta:
        model = Carrito
        fields = ['id', 'usuario', 'items', 'total', 'creado_en']