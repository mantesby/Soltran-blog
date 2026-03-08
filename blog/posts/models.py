from django.db import models
from users.models import UserProfile

# Create your models here.


def image_post(instance, filename):
    return f"posts/{instance.author.username}/{filename}"


class Post(models.Model):
    author = models.ForeignKey(
        UserProfile, on_delete=models.CASCADE, to_field="username", related_name="posts"
    )
    title = models.CharField(max_length=120)
    text = models.TextField(max_length=25000)
    image = models.ImageField(upload_to=image_post)
    pub_date = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "posts"
        verbose_name = "Posts"
        verbose_name_plural = "Posts"
        ordering = ["-pub_date"]
