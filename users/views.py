from django.shortcuts import render

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import UserSetting
from .serializers import UserSettingSerializer

class UserSettingView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        setting, created = UserSetting.objects.get_or_create(user=request.user)
        serializer = UserSettingSerializer(setting)
        return Response(serializer.data)
    
    def post(self, request):
        setting, created = UserSetting.objects.get_or_create(user=request.user)
        serializer = UserSettingSerializer(setting, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)