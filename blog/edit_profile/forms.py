from django.forms import ModelForm
from users.models import UserProfile


class EditProfileForm(ModelForm):
    class Meta:
        model = UserProfile
        fields = ["first_name", "last_name", "email", "bio"]


class EditAvatarForm(ModelForm):
    class Meta:
        model = UserProfile
        fields = ["avatar"]
