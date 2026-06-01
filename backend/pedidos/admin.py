from django.contrib import admin
from .models import Pedido, PedidoItem

class PedidoItemInline(admin.TabularInline):
    model = PedidoItem
    extra = 0
    readonly_fields = ('subtotal',)
    
    def subtotal(self, obj):
        return obj.subtotal()
    subtotal.short_description = 'Subtotal'

@admin.register(Pedido)
class PedidoAdmin(admin.ModelAdmin):
    list_display = ('id', 'usuario', 'fecha', 'total_formateado', 'estado', 'pagado', 'telefono')
    list_filter = ('estado', 'pagado', 'fecha', 'metodo_pago')
    search_fields = ('usuario__username', 'usuario__email', 'id', 'telefono')
    list_editable = ('estado',)
    readonly_fields = ('fecha', 'fecha_pago')
    inlines = [PedidoItemInline]
    
    def total_formateado(self, obj):
        return f"${obj.total:,.0f}"
    total_formateado.short_description = 'Total'
    
    actions = ['marcar_como_confirmado', 'marcar_como_preparando', 'marcar_como_enviado', 'marcar_como_entregado']
    
    def marcar_como_confirmado(self, request, queryset):
        queryset.update(estado='confirmado')
        self.message_user(request, f"{queryset.count()} pedido(s) confirmado(s)")
    marcar_como_confirmado.short_description = "Confirmar pedidos seleccionados"
    
    def marcar_como_preparando(self, request, queryset):
        queryset.update(estado='preparando')
        self.message_user(request, f"{queryset.count()} pedido(s) en preparación")
    marcar_como_preparando.short_description = "Marcar como preparando"
    
    def marcar_como_enviado(self, request, queryset):
        queryset.update(estado='enviado')
        self.message_user(request, f"{queryset.count()} pedido(s) enviado(s)")
    marcar_como_enviado.short_description = "Marcar como enviado"
    
    def marcar_como_entregado(self, request, queryset):
        queryset.update(estado='entregado')
        self.message_user(request, f"{queryset.count()} pedido(s) entregado(s)")
    marcar_como_entregado.short_description = "Marcar como entregado"

@admin.register(PedidoItem)
class PedidoItemAdmin(admin.ModelAdmin):
    list_display = ('id', 'pedido', 'producto', 'nombre_producto', 'cantidad', 'precio_formateado', 'subtotal_item')
    list_filter = ('pedido__estado',)
    search_fields = ('nombre_producto', 'producto__nombre', 'pedido__usuario__username')
    
    def precio_formateado(self, obj):
        return f"${obj.precio_unitario:,.0f}"
    precio_formateado.short_description = 'Precio'
    
    def subtotal_item(self, obj):
        return f"${obj.subtotal():,.0f}"
    subtotal_item.short_description = 'Subtotal'