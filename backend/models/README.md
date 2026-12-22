# ERD model inventory

Add Mongoose models here after the ERD is confirmed. Keep collection relationships and constraints aligned with that design.

| Area | Entities |
| --- | --- |
| Accounts and providers | User, Customer, Professional, Gym |
| Fitness and nutrition | FitnessRecord, NutritionPlan, Food, WorkoutPlan, Exercise |
| Booking and communication | Availability, Booking, LiveSession, Message |
| Community and oversight | CommunityPost, Comment, Complaint |
| Membership and shop | Membership, Product, Order, Payment |
| Plan and order items | PlanFood, PlanExercise, OrderItem |

The 23 names above match the supplied ERD list. Business Owner and Administrator are application roles. The list does not define separate entities for those roles.
