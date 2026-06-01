from django.db import models
from django.conf import settings
from productos.models import Producto

class Pedido(models.Model):
    ESTADO_CHOICES = [
        ('pendiente', '⏳ Pendiente'),
        ('confirmado', '✅ Confirmado'),
        ('preparando', '👨‍🍳 Preparando'),
        ('enviado', '🚚 Enviado'),
        ('entregado', '🏠 Entregado'),
        ('cancelado', '❌ Cancelado'),
    ]
    
    usuario = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='pedidos')
    fecha = models.DateTimeField(auto_now_add=True)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    estado = models.CharField(max_length=20, choices=ESTADO_CHOICES, default='pendiente')
    
    # Datos de envío
    direccion = models.TextField()
    telefono = models.CharField(max_length=15)
    notas = models.TextField(blank=True, null=True)
    
    # Pago
    metodo_pago = models.CharField(max_length=50, default='efectivo')
    pagado = models.BooleanField(default=False)
    fecha_pago = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"Pedido #{self.id} - {self.usuario.username} - {self.estado}"
    
    class Meta:
        ordering = ['-fecha']

class PedidoItem(models.Model):
    pedido = models.ForeignKey(Pedido, on_delete=models.CASCADE, related_name='items')
    producto = models.ForeignKey(Producto, on_delete=models.CASCADE)
    nombre_producto = models.CharField(max_length=100)  # Guardar nombre por si el producto se edita
    precio_unitario = models.DecimalField(max_digits=10, decimal_places=2)
    cantidad = models.PositiveIntegerField()
    
    def subtotal(self):
        return self.precio_unitario * self.cantidad
    
    def __str__(self):
        return f"{self.cantidad} x {self.nombre_producto}"

# Create your models here.
