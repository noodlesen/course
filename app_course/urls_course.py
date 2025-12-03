# urls.py
from django.urls import path
from . import views

urlpatterns = [
    
    path('', views.course_page, name="course_page"),
    
    # Получение данных курса
    path("api/course/<int:course_id>/", views.get_course, name="get_course"),

    # Получение прогресса пользователя
    path("api/course/<int:course_id>/progress/", views.get_progress, name="get_progress"),

    # Сохранение прогресса пользователя
    path("api/course/<int:course_id>/save_progress/", views.save_progress, name="save_progress"),
]
