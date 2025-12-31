from django.urls import path
from .views import UserSettingView

urlpatterns = [
    path('settings/', UserSettingView.as_view(), name='user-settings'),
]
