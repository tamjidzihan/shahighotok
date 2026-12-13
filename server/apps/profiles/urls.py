from django.urls import path

from .views import ProfileSearchView, ProfileView


urlpatterns = [
    path("profile/", ProfileView.as_view()),
    path("profile/me/", ProfileView.as_view()),
    path("profiles/search/", ProfileSearchView.as_view()),
]
