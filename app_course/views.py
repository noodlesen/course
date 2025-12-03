from django.shortcuts import render

# Create your views here.
from django.shortcuts import get_object_or_404
from django.http import JsonResponse, HttpResponseForbidden
from django.views.decorators.http import require_GET, require_POST
from django.views.decorators.csrf import ensure_csrf_cookie, csrf_exempt
from django.contrib.auth.decorators import login_required
from django.utils.decorators import method_decorator
from .models import Course, CourseProgress


def course_page(request):
    return render(request, "app_course/course.html")


# Получение данных курса
@ensure_csrf_cookie
@require_GET
def get_course(request, course_id):
    # course = get_object_or_404(Course, id=course_id)
    user = request.user if request.user.is_authenticated else None

    # response_data = {
    #     "id": course.pk,
    #     "title": course.title,
    #     "slides": course.data.get("slides", []),
    #     "user": {
    #         "id": user.id,
    #         "username": user.username
    #     } if user else None,
    # }

    course_json = [
        {
            "kind": "info",
            "text": "Модуль 1: Введение в веб-разработку.\nЧто такое HTML, CSS и JavaScript.",
        },
        {
            "kind": "info",
            "text": "HTML — это язык разметки, который описывает структуру веб-страницы.",
        },
        {
            "kind": "info",
            "text": "CSS управляет внешним видом страницы: цветами, шрифтами и расположением элементов.",
        },
        {
            "kind": "info",
            "text": "JavaScript добавляет интерактивность: обработку событий, динамические изменения контента.",
        },
        {
            "kind": "quiz",
            "questions": [
                {
                    "q": "Что описывает HTML?",
                    "a": [
                        "Стиль страницы",
                        "Логику страницы",
                        "Структуру страницы",
                        "Серверную часть",
                    ],
                    "correct": 2,
                },
                {
                    "q": "Что делает CSS?",
                    "a": [
                        "Создаёт структуры",
                        "Управляет стилями",
                        "Добавляет логику",
                        "Обрабатывает запросы",
                    ],
                    "correct": 1,
                },
                {
                    "q": "Что позволяет JavaScript на странице?",
                    "a": [
                        "Менять структуру HTML",
                        "Добавлять стили",
                        "Обрабатывать события",
                        "Создавать сервер",
                    ],
                    "correct": 2,
                },
            ],
        },
        {
            "kind": "info",
            "text": "Модуль 2: Основы HTML.\nТеги, атрибуты, структура документа.",
        },
        {
            "kind": "info",
            "text": "Теги HTML обрамляют содержимое. Например: <p> — абзац, <h1> — заголовок.",
        },
        {
            "kind": "info",
            "text": "Атрибуты добавляют дополнительную информацию к тегам, например id, class или src.",
        },
        {
            "kind": "info",
            "text": "HTML-документ имеет структуру: <!DOCTYPE html>, <html>, <head>, <body>.",
        },
        {
            "kind": "quiz",
            "questions": [
                {
                    "q": "Какой тег обозначает абзац?",
                    "a": ["<div>", "<p>", "<h1>", "<span>"],
                    "correct": 1,
                },
                {
                    "q": "Где обычно подключаются стили и метаданные?",
                    "a": ["<body>", "<head>", "<footer>", "<section>"],
                    "correct": 1,
                },
                {
                    "q": "Что такое атрибут?",
                    "a": [
                        "Тег внутри тега",
                        "Доп. информация для тега",
                        "Внешний стиль",
                        "Скрипт на JS",
                    ],
                    "correct": 1,
                },
            ],
        },
        {
            "kind": "info",
            "text": "Модуль 3: Основы CSS.\nСелекторы, свойства, каскадность.",
        },
        {
            "kind": "info",
            "text": "Селекторы выбирают элементы для применения стилей, например по тегу, классу или id.",
        },
        {
            "kind": "info",
            "text": "Свойства управляют внешним видом: color, font-size, margin, padding и т.д.",
        },
        {
            "kind": "info",
            "text": "Каскадность определяет, какие стили применяются, если несколько правил совпадают.",
        },
        {
            "kind": "info",
            "text": "CSS можно подключать внешним файлом, через <style> или inline.",
        },
        {
            "kind": "quiz",
            "questions": [
                {
                    "q": "Что такое селектор в CSS?",
                    "a": [
                        "Свойство стиля",
                        "Элемент для выбора",
                        "HTML-тег",
                        "Класс JS",
                    ],
                    "correct": 1,
                },
                {
                    "q": "Какой CSS-свойство задаёт цвет текста?",
                    "a": ["background-color", "text-color", "color", "font-color"],
                    "correct": 2,
                },
                {
                    "q": "Что означает каскадность?",
                    "a": [
                        "Порядок применения стилей",
                        "Сортировку элементов",
                        "Логику JS",
                        "Размер шрифта",
                    ],
                    "correct": 0,
                },
            ],
        },
    ]
    response_data = {
        "id": 1,
        "title": "test_course",
        "slides": course_json,  # course.data.get("slides", []),
        "user": {"id": user.id, "username": user.username} if user else None,
    }
    return JsonResponse(response_data)


# Получение прогресса пользователя по курсу
@login_required
@require_GET
def get_progress(request, course_id):
    progress, _ = CourseProgress.objects.get_or_create(
        course_id=course_id, user=request.user
    )
    return JsonResponse(
        {
            "course_id": course_id,
            "user_id": request.user.id,
            "progress": progress.progress,  # предполагаем, что это JSONField
        }
    )


# Сохранение прогресса пользователя
@login_required
@require_POST
def save_progress(request, course_id):
    import json

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "invalid json"}, status=400)

    progress, _ = CourseProgress.objects.get_or_create(
        course_id=course_id, user=request.user
    )
    progress.progress = data
    progress.save()
    return JsonResponse({"status": "ok"})


# Вспомогательный эндпойнт для проверки CSRF токена (опционально)
@ensure_csrf_cookie
@require_GET
def get_csrf_token(request):
    # Просто отдаем куку csrftoken
    return JsonResponse({"csrfToken": request.META.get("CSRF_COOKIE")})
