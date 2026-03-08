"""
URL configuration for blog project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.contrib import admin
from django.urls import path, include
from django.conf.urls.static import static
from django.conf import settings
from allauth.account import views as allauth_views
from profiles.converter import UsernameConverter
from profiles.views import ProfileUser
from django.urls import register_converter
from django.urls.converters import get_converters
from home_page.views import home_page

if "user" not in get_converters():
    register_converter(UsernameConverter, "user")


urlpatterns = (
    [
        path("admin/", admin.site.urls),
        path("login/", allauth_views.login, name="account_login"),
        path("signup/", allauth_views.signup, name="account_signup"),
        path("user/<user:username>/", ProfileUser.as_view(), name="profile"),
        path("post/", include("posts.urls")),
        path("settings/", include("edit_profile.urls"), name="edit_profile"),
        path("accounts/", include("allauth.urls")),
        path("", home_page, name="home_page"),
    ]
    + static(settings.STATIC_URL, document_root=settings.STATIC_URL)
    + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
)
