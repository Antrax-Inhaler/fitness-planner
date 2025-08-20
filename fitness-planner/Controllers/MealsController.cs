using fitness_planner.Data;
using FitnessPlanner.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace fitness_planner.Controllers
{
    // Controllers/MealsController.cs
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class MealsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public MealsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Meals
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Meal>>> GetMeals()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return await _context.Meals
                .Where(m => m.UserId == userId)
                .ToListAsync();
        }

        // GET: api/Meals/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Meal>> GetMeal(int id)
        {
            var meal = await _context.Meals.FindAsync(id);

            if (meal == null)
            {
                return NotFound();
            }

            // Check if the meal belongs to the current user
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (meal.UserId != userId)
            {
                return Forbid();
            }

            return meal;
        }

        // POST: api/Meals
        [HttpPost]
        public async Task<ActionResult<Meal>> PostMeal(Meal meal)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            meal.UserId = userId;

            _context.Meals.Add(meal);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetMeal", new { id = meal.Id }, meal);
        }

        // PUT: api/Meals/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutMeal(int id, Meal meal)
        {
            if (id != meal.Id)
            {
                return BadRequest();
            }

            // Check if the meal belongs to the current user
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var existingMeal = await _context.Meals.FindAsync(id);
            if (existingMeal == null || existingMeal.UserId != userId)
            {
                return Forbid();
            }

            meal.UserId = userId; // Ensure ownership
            _context.Entry(meal).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MealExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // DELETE: api/Meals/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMeal(int id)
        {
            var meal = await _context.Meals.FindAsync(id);
            if (meal == null)
            {
                return NotFound();
            }

            // Check if the meal belongs to the current user
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (meal.UserId != userId)
            {
                return Forbid();
            }

            _context.Meals.Remove(meal);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool MealExists(int id)
        {
            return _context.Meals.Any(e => e.Id == id);
        }
    }
}
