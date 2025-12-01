using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseCors("AllowReactApp");
app.UseHttpsRedirection();

var tasks = new List<Task>();

app.MapGet("/tasks", () =>
{
    return Results.Ok(tasks);
})
.WithName("GetTasks")
.WithOpenApi();

app.MapPost("/tasks", (AddTaskRequest request) =>
{
    if (string.IsNullOrWhiteSpace(request.Title))
    {
        return Results.BadRequest("Title cannot be empty.");
    }

    var task = new Task(Guid.NewGuid(), request.Title, request.IsCompleted);
    tasks.Add(task);
    return Results.Ok(tasks);
})
.WithName("PostTask")
.WithOpenApi();

app.MapPut("/tasks/{id}/complete", ([FromRoute] Guid id, CompleteTaskRequest request) =>
{
    var taskIndex = tasks.FindIndex(t => t.Id == id);
    if (taskIndex == -1)
    {
        return Results.NotFound();
    }
    var updatedTask = tasks[taskIndex] with { IsCompleted = request.IsCompleted };
    tasks[taskIndex] = updatedTask;
    return Results.Ok(updatedTask);
})
.WithName("CompleteTask")
.WithOpenApi();

app.Run();


record Task(Guid Id, string Title, bool IsCompleted);
record AddTaskRequest(string Title, bool IsCompleted);
record CompleteTaskRequest(bool IsCompleted);