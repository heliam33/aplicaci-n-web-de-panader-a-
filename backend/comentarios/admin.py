from django.contrib import admin
from .models import Comentario

@admin.register(Comentario)
class ComentarioAdmin(admin.ModelAdmin):
    list_display = ('id', 'producto', 'usuario', 'calificacion', 'fecha', 'visible')
    list_filter = ('calificacion', 'visible', 'fecha')
    search_fields = ('usuario__username', 'producto__nombre', 'contenido')
    list_editable = ('visible',)
    readonly_fields = ('fecha',)
    
    actions = ['aprobar_comentarios', 'ocultar_comentarios']
    
    def aprobar_comentarios(self, request, queryset):
        queryset.update(visible=True)
        self.message_user(request, f"{queryset.count()} comentario(s) aprobado(s)")
    aprobar_comentarios.short_description = "Aprobar comentarios seleccionados"
    
    def ocultar_comentarios(self, request, queryset):
        queryset.update(visible=False)
        self.message_user(request, f"{queryset.count()} comentario(s) ocultado(s)")
    ocultar_comentarios.short_description = "Ocultar comentarios seleccionados"
# Register your models here.
