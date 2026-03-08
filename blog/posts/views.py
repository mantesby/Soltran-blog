from django.shortcuts import render, redirect
from django.http import HttpRequest
from django.contrib.auth.decorators import login_required
from django.urls import reverse
from posts.forms import CreatePost
from django.contrib.auth.mixins import LoginRequiredMixin
from django.views.generic.detail import DetailView
from posts.models import Post


# Create your views here.
@login_required
def create_post(request: HttpRequest):
    if request.method == "POST":
        form = CreatePost(request.POST, request.FILES)

        if form.is_valid():
            post = form.save(commit=False)
            post.author = request.user
            post.save()
            url = reverse("post_detail", kwargs={"pk": post.id})
            return redirect(url)
        else:
            print(form.errors)
    else:
        form = CreatePost()
    return render(request, "posts/create_post.html", {"form": form})


class PostDetailView(LoginRequiredMixin, DetailView):
    model = Post
    template_name = "posts/post_detail.html"
    login_url = "account_login"
