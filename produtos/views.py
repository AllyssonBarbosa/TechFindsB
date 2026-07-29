from django.shortcuts import render
from django.db. models import Q
from .models import Produto

def index(request, categoria=None):
    produtos = Produto.objects.all()

    if categoria:
        produtos = Produto.objects.filter(categoria=categoria)
    busca = request.GET .get('busca')
    if busca:
        produtos = produtos.filter(
            Q(nome__icontains=busca) | Q(descricao__icontains=busca)
        )
    return render(request, 'produtos/index.html', {
        'produtos': produtos,
        'categoria_atual': categoria,
        'busca_atual': busca or ''
    })