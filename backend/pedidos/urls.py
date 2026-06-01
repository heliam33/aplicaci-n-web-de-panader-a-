from django.urls import path
from . import views

urlpatterns = [
    path('crear/', views.crear_pedido, name='crear_pedido'),
    path('mis-pedidos/', views.mis_pedidos, name='mis_pedidos'),
    path('admin/todos/', views.todos_pedidos, name='todos_pedidos'),
    path('admin/<int:pedido_id>/estado/', views.actualizar_estado, name='actualizar_estado'),
    path('admin/<int:pedido_id>/pagar/', views.marcar_pagado, name='marcar_pagado'),
]