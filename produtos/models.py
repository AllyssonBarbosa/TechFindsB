from django.db import models

class Produto(models.Model):
    CATEGORIA_CHOISES = [
        ('perifericos', 'Periféricos'),
        ('casa_inteligente', 'Casa Inteligente'),
        ('gadgets', 'Gadgets'),
        ('hardware', 'Hardware'),
        ('outros', 'Outros'),
    ]
    nome = models.CharField(max_length=100)
    descricao = models.TextField()
    preco = models.DecimalField(max_digits= 10, decimal_places=2)
    imagem = models.ImageField(upload_to= 'produtos_img/')
    link = models.URLField(max_length=500)
    categoria = models.CharField(
        max_length=30,
        choices=CATEGORIA_CHOISES,
        default='outros'
    )

    def __str__(self):
        return self.nome