#from django.shortcuts import render
#from django.http import HttpResponse
#from django.template import loader
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import User
from .serializer import ReactSerializer

class ReactView(APIView):
    serializer_class = ReactSerializer
    
    def get(self, request):
        users = User.objects.all()
        serializer = ReactSerializer(users, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = ReactSerializer(data=request.data)
        if serializer.is_valid(raise_exception=True):
            serializer.save()
            return Response(serializer.data)
