from django.db import models
from django.db import models
from django.conf import settings
from productos.models import Producto

class Comentario(models.Model):
    producto = models.ForeignKey(Producto, on_delete=models.CASCADE, related_name='comentarios')
    usuario = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    contenido = models.TextField()
    calificacion = models.PositiveSmallIntegerField(choices=[(i, i) for i in range(1, 6)], default=5)
    fecha = models.DateTimeField(auto_now_add=True)
    visible = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.usuario.username} - {self.producto.nombre} ({self.calificacion}★)"

# Create your models here.
