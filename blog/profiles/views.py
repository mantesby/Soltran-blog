from django.views.generic.detail import DetailView
from django.contrib.auth.mixins import LoginRequiredMixin
from users.models import UserProfile


class ProfileUser(LoginRequiredMixin, DetailView):
    model = UserProfile
    slug_url_kwarg = "username"
    slug_field = "username"
    template_name = "profiles/profile.html"
    login_url = "account_login"

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        user = UserProfile.objects.prefetch_related("posts").get(
            username=context["object"]
        )
        context["user_posts"] = user.posts.all()  # type: ignore
        return context
