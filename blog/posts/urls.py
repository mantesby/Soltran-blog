from django.urls import path
from posts.views import create_post, PostDetailView

urlpatterns = [
    path("create/", create_post, name="create_post"),
    path("<int:pk>/", PostDetailView.as_view(), name="post_detail"),
]
