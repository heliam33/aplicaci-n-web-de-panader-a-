from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.utils.translation import gettext_lazy as _
from .models import Usuario

@admin.register(Usuario)
class UsuarioAdmin(UserAdmin):
    list_display = ('id', 'username', 'email', 'telefono', 'es_admin', 'is_active', 'fecha_registro')
    list_filter = ('es_admin', 'is_active', 'date_joined')
    search_fields = ('username', 'email', 'telefono')
    list_editable = ('es_admin', 'is_active')
    readonly_fields = ('fecha_registro', 'last_login', 'date_joined')
    
    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        (_('Información personal'), {'fields': ('first_name', 'last_name', 'email', 'telefono', 'bio')}),
        (_('Permisos'), {'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions', 'es_admin')}),
        (_('Fechas importantes'), {'fields': ('last_login', 'date_joined', 'fecha_registro')}),
    )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'email', 'password1', 'password2', 'telefono', 'es_admin'),
        }),
    )
    
    ordering = ('-date_joined',)
    
    actions = ['activar_usuarios', 'desactivar_usuarios', 'hacer_admin', 'quitar_admin']
    
    def activar_usuarios(self, request, queryset):
        queryset.update(is_active=True)
        self.message_user(request, f"{queryset.count()} usuario(s) activado(s)")
    activar_usuarios.short_description = "Activar usuarios seleccionados"
    
    def desactivar_usuarios(self, request, queryset):
        queryset.update(is_active=False)
        self.message_user(request, f"{queryset.count()} usuario(s) desactivado(s)")
    desactivar_usuarios.short_description = "Desactivar usuarios seleccionados"
    
    def hacer_admin(self, request, queryset):
        queryset.update(es_admin=True)
        self.message_user(request, f"{queryset.count()} usuario(s) ahora son administradores")
    hacer_admin.short_description = "Dar permisos de administrador"
    
    def quitar_admin(self, request, queryset):
        queryset.update(es_admin=False)
        self.message_user(request, f"{queryset.count()} usuario(s) ya no son administradores")
    quitar_admin.short_description = "Quitar permisos de administrador"

# Register your models here.
