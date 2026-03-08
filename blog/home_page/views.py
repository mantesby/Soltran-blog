from django.shortcuts import render
from posts.models import Post


# Create your views here.
def home_page(request):
    posts = Post.objects.order_by("-pub_date")[:10]
    return render(request, "home/home_page.html", {"posts": posts})
