from django.core.management.base import BaseCommand
from productos.models import Categoria

class Command(BaseCommand):
    help = 'Crea categorías iniciales'

    def handle(self, *args, **kwargs):
        categorias = ['pan', 'bebida', 'pastel']
        for cat in categorias:
            Categoria.objects.get_or_create(nombre=cat.capitalize(), slug=cat)
            self.stdout.write(f'Categoría {cat} creada')