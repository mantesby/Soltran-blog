from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.


def user_directory_path(instance, filename):
    # file will be uploaded to MEDIA_ROOT/avatars/<username>/<filename>
    return f"avatars/{instance.username}/{filename}"


class UserProfile(AbstractUser):
    avatar = models.ImageField(
        verbose_name="avatar", upload_to=user_directory_path, null=True, blank=True
    )
    bio = models.TextField(verbose_name="bio", null=True, blank=True)

    class Meta:
        verbose_name = "User Profile"
        verbose_name_plural = "User Profiles"
