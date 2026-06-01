from django.contrib import admin
from .models import Categoria, Producto

@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('id', 'nombre', 'slug')
    search_fields = ('nombre',)
    prepopulated_fields = {'slug': ('nombre',)}
    
    def get_ordering(self, request):
        return ('nombre',)

@admin.register(Producto)
class ProductoAdmin(admin.ModelAdmin):
    list_display = ('id', 'nombre', 'precio_formateado', 'stock', 'categoria', 'disponible', 'fecha_creacion')
    # ✅ CORREGIDO: Solo campos REALES de la base de datos en list_editable
    list_editable = ('stock', 'disponible')  # ← Quité 'precio_formateado'
    list_filter = ('disponible', 'categoria', 'fecha_creacion')
    search_fields = ('nombre', 'descripcion')
    readonly_fields = ('fecha_creacion',)
    list_per_page = 20
    
    def precio_formateado(self, obj):
        return f"${obj.precio:,.0f}"
    precio_formateado.short_description = 'Precio'
    
    actions = ['marcar_disponible', 'marcar_no_disponible']
    
    def marcar_disponible(self, request, queryset):
        queryset.update(disponible=True)
        self.message_user(request, f"{queryset.count()} producto(s) marcado(s) como disponible(s)")
    marcar_disponible.short_description = "Marcar como disponibles"
    
    def marcar_no_disponible(self, request, queryset):
        queryset.update(disponible=False)
        self.message_user(request, f"{queryset.count()} producto(s) marcado(s) como no disponible(s)")
    marcar_no_disponible.short_description = "Marcar como no disponibles"