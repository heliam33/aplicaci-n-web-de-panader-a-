from django.contrib import admin
from .models import Carrito, CarritoItem

class CarritoItemInline(admin.TabularInline):
    model = CarritoItem
    extra = 0
    readonly_fields = ('subtotal',)
    
    def subtotal(self, obj):
        return obj.subtotal()
    subtotal.short_description = 'Subtotal'

@admin.register(Carrito)
class CarritoAdmin(admin.ModelAdmin):
    list_display = ('id', 'usuario', 'creado_en', 'actualizado_en', 'pagado', 'total_carrito')
    list_filter = ('pagado', 'creado_en', 'actualizado_en')
    search_fields = ('usuario__username', 'usuario__email')
    readonly_fields = ('creado_en', 'actualizado_en', 'total_carrito')
    inlines = [CarritoItemInline]
    
    def total_carrito(self, obj):
        return f"${obj.total():,.0f}"
    total_carrito.short_description = 'Total'

@admin.register(CarritoItem)
class CarritoItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'carrito', 'producto', 'cantidad', 'subtotal_item')
    list_filter = ('carrito__pagado',)
    search_fields = ('producto__nombre', 'carrito__usuario__username')
    
    def subtotal_item(self, obj):
        return f"${obj.subtotal():,.0f}"
    subtotal_item.short_description = 'Subtotal'

# Register your models here.
