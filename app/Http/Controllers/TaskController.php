<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class TaskController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Task::with('category');

        // Filter by task status
        if ($request->filled('status')) {
            $query->where('status', $request->query('status'));
        }

        // Filter by category
        if ($request->filled('category_id')) {
            $query->where(
                'category_id',
                $request->query('category_id')
            );
        }

        $tasks = $query
            ->latest()
            ->get();

        return response()->json([
            'code' => 200,
            'success' => true,
            'message' => 'Tasks retrieved successfully.',
            'data' => $tasks,
        ], 200);
    }

    /**
     * Store a newly created task.
     */
    public function store(StoreTaskRequest $request): JsonResponse
    {
        $task = Task::create($request->validated());

        $task->load('category');

        return response()->json([
            'code' => 201,
            'success' => true,
            'message' => 'Task created successfully.',
            'data' => $task,
        ], 201);
    }

    /**
     * Update an existing task.
     */
    public function update(
        UpdateTaskRequest $request,
        Task $task
    ): JsonResponse {
        $task->update($request->validated());

        $task->load('category');

        return response()->json([
            'code' => 200,
            'success' => true,
            'message' => 'Task updated successfully.',
            'data' => $task,
        ], 200);
    }

    /**
     * Delete an existing task.
     */
    public function destroy(Task $task): JsonResponse
    {
        $task->delete();

        return response()->json([
            'code' => 200,
            'success' => true,
            'message' => 'Task deleted successfully.',
        ], 200);
    }
}
