import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Task


@csrf_exempt
def task_api(request, id=None):

    # GET - View Tasks
    if request.method == "GET":

        tasks = Task.objects.all().order_by('-id')

        data = []

        for task in tasks:
            data.append({
                "id": task.id,
                "title": task.title,
                "completed": task.completed
            })

        return JsonResponse(data, safe=False)


    # POST - Add Task
    elif request.method == "POST":

        body = json.loads(request.body)

        title = body.get("title", "").strip()

        if not title:
            return JsonResponse(
                {"error": "Task title required"},
                status=400
            )

        task = Task.objects.create(title=title)

        return JsonResponse({
            "message": "Task Added Successfully",
            "id": task.id,
            "title": task.title,
            "completed": task.completed
        })


    # PUT - Edit Task
    elif request.method == "PUT":

        try:
            task = Task.objects.get(id=id)

            body = json.loads(request.body)

            task.title = body.get("title", task.title).strip()
            task.completed = body.get("completed", task.completed)

            if not task.title:
                return JsonResponse(
                    {"error": "Task title required"},
                    status=400
                )

            task.save()

            return JsonResponse({
                "message": "Task Updated Successfully"
            })

        except Task.DoesNotExist:
            return JsonResponse(
                {"error": "Task Not Found"},
                status=404
            )


    # DELETE - Delete Task
    elif request.method == "DELETE":

        try:
            task = Task.objects.get(id=id)

            task.delete()

            return JsonResponse({
                "message": "Task Deleted Successfully"
            })

        except Task.DoesNotExist:
            return JsonResponse(
                {"error": "Task Not Found"},
                status=404
            )

    return JsonResponse(
        {"error": "Invalid Method"},
        status=405
    )