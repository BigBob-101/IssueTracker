from django.db import models

#desc, name, priority, 
class Project(models.Model):
    name = models.CharField(max_length=30)
    desc = models.TextField
    priority = models.IntegerField(default=1)

