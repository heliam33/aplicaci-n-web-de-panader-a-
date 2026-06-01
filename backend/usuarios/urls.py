from django.urls import path
from . import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    # Autenticación
    path('registro/', views.registrar, name='registro'),
    path('login/', views.login, name='login'),
    path('logout/', views.logout, name='logout'),
    
    # Dashboards
    path('dashboard/', views.dashboard_usuario, name='dashboard'),
    path('admin/dashboard/', views.dashboard_admin, name='admin_dashboard'),
    path('admin/usuarios/<int:id>/toggle/', views.toggle_usuario, name='toggle_usuario'),
    path('admin/usuarios/<int:id>/eliminar/', views.eliminar_usuario, name='eliminar_usuario'),
    
    # Productos (público)
    path('productos/', views.listar_productos, name='productos'),
    path('productos/categoria/<slug:categoria_slug>/', views.productos_por_categoria, name='productos_categoria'),
    
    # Productos (admin) - CRUD COMPLETO
    path('admin/productos/', views.admin_listar_productos, name='admin_listar_productos'),
    path('admin/productos/crear/', views.admin_crear_producto, name='admin_crear_producto'),
    path('admin/productos/<int:id>/actualizar/', views.admin_actualizar_producto, name='admin_actualizar_producto'),
    path('admin/productos/<int:id>/eliminar/', views.admin_eliminar_producto, name='admin_eliminar_producto'),
    
    # Carrito
    path('carrito/', views.ver_carrito, name='carrito'),
    path('carrito/agregar/', views.agregar_al_carrito, name='agregar_carrito'),
    path('carrito/item/<int:item_id>/eliminar/', views.eliminar_item_carrito, name='eliminar_item'),
    path('carrito/item/<int:item_id>/actualizar/', views.actualizar_cantidad, name='actualizar_cantidad'),
    
    # Comentarios
    path('productos/<int:producto_id>/comentarios/', views.listar_comentarios, name='comentarios'),
    path('productos/<int:producto_id>/comentarios/nuevo/', views.crear_comentario, name='crear_comentario'),
    
    # Estadísticas
    path('admin/estadisticas/', views.estadisticas_ventas, name='estadisticas_ventas'),
     path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]