from django.db import models
from django.contrib.auth.models import User
class UserSetting(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    columns = models.IntegerField(default=3)

    def __str__(self):
        return f"{self.user.username} - {self.columns} cols"
