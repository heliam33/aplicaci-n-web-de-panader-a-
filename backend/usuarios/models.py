from django.db import models
from django.contrib.auth.models import AbstractUser

class Usuario(AbstractUser):
    telefono = models.CharField(max_length=15, blank=True, null=True)
    fecha_registro = models.DateTimeField(auto_now_add=True)
    bio = models.TextField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    es_admin = models.BooleanField(default=False)
    
    def __str__(self):
        return self.username