from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.http import HttpRequest
from edit_profile.forms import EditProfileForm, EditAvatarForm


# Create your views here.
@login_required
def edit_profile(request: HttpRequest):
    if request.method == "POST":
        print(request.POST)
        # Здесь обработка данных из формы и сохранение изменений профиля
        action = request.FILES.get("avatar")
        if action is not None:
            form_avatar = EditAvatarForm(
                request.POST, request.FILES, instance=request.user
            )  # type: ignore
            if form_avatar.is_valid():
                form_avatar.save()
        else:
            form_edit = EditProfileForm(request.POST, instance=request.user)  # type: ignore
            if form_edit.is_valid():
                form_edit.save()

    return render(request, "profiles/edit_profile.html")
