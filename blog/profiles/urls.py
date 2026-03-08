from django.urls import path
from .views import ProfileUser

urlpatterns = [path("<username:username>/", ProfileUser.as_view(), name="profile")]
