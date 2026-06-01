from rest_framework import serializers
from .models import Comentario

class ComentarioSerializer(serializers.ModelSerializer):
    usuario_nombre = serializers.ReadOnlyField(source='usuario.username')
    
    class Meta:
        model = Comentario
        fields = ['id', 'producto', 'usuario', 'usuario_nombre', 'contenido', 'calificacion', 'fecha', 'visible']
        read_only_fields = ['usuario', 'fecha']