using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace fitness_planner.Models
{
    public class Workout
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Name { get; set; }

        [MaxLength(500)]
        public string Description { get; set; }

        [Required]
        [Range(0, 1000)]
        public int Duration { get; set; } // in minutes

        [DataType(DataType.DateTime)]
        public DateTime WorkoutDate { get; set; }

        [Range(0, 10000)]
        public int CaloriesBurned { get; set; }

        public string UserId { get; set; }

        [ForeignKey("UserId")]
        public virtual IdentityUser User { get; set; }
    }
}