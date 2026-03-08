from allauth.account.adapter import DefaultAccountAdapter
from django.urls import reverse


class Adapter(DefaultAccountAdapter):
    def get_login_redirect_url(self, request):
        user = request.user
        return reverse("profile", kwargs={"username": user.username})

    def get_signup_redirect_url(self, request):
        user = request.user
        return reverse("profile", kwargs={"username": user.username})
