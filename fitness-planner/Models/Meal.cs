using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace fitness_planner.Models
{
    public class Meal
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Name { get; set; }

        [MaxLength(500)]
        public string Description { get; set; }

        [Required]
        [Range(0, 10000)]
        public int Calories { get; set; }

        [Precision(6, 2)]
        [Range(0, 1000)]
        public decimal Protein { get; set; }

        [Precision(6, 2)]
        [Range(0, 1000)]
        public decimal Carbs { get; set; }

        [Precision(6, 2)]
        [Range(0, 1000)]
        public decimal Fat { get; set; }

        [DataType(DataType.DateTime)]
        public DateTime MealTime { get; set; }

        public string UserId { get; set; }

        [ForeignKey("UserId")]
        public virtual IdentityUser User { get; set; }
    }
}