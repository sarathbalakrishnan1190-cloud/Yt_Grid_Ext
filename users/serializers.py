from rest_framework import serializers
from .models import UserSetting

class UserSettingSerializer(serializers.ModelSerializer):
    class Meta:
        models = UserSetting
        fields = ['columns'] 