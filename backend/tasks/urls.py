from django.urls import path
from . import views

urlpatterns = [

    path('tasks/', views.task_api),

    path('tasks/<int:id>/', views.task_api),

]