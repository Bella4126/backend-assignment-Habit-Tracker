const supabase = require('../config/database');
const { isValidFrequency } = require('../utils/validators');

class HabitService {
  // naya habit create karo
  async createHabit(userId, habitData) {
    const { title, description, frequency, tags, reminder_time } = habitData;

    // validate karo
    if (!title || !frequency) {
      throw new Error('Title and frequency are required');
    }

    if (!isValidFrequency(frequency)) {
      throw new Error('Frequency must be either "daily" or "weekly"');
    }

    // habit insert karo
    const { data: habit, error } = await supabase
      .from('habits')
      .insert([{
        user_id: userId,
        title,
        description: description || '',
        frequency,
        tags: tags || [],
        reminder_time: reminder_time || null
      }])
      .select('*')
      .single();

    if (error) {
      throw new Error('Failed to create habit');
    }

    return habit;
  }

  // user ke saare habits nikalo with optional filtering
  async getUserHabits(userId, filters = {}) {
    let query = supabase
      .from('habits')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    // tag filter apply karo agar diya gaya ho
    if (filters.tag) {
      query = query.contains('tags', [filters.tag]);
    }

    // pagination apply karo
    if (filters.page && filters.limit) {
      const page = parseInt(filters.page);
      const limit = parseInt(filters.limit);
      const offset = (page - 1) * limit;
      query = query.range(offset, offset + limit - 1);
    }

    const { data: habits, error } = await query;

    if (error) {
      throw new Error('Failed to fetch habits');
    }

    return habits;
  }

  // specific habit nikalo
  async getHabitById(habitId, userId) {
    const { data: habit, error } = await supabase
      .from('habits')
      .select('*')
      .eq('id', habitId)
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      throw new Error('Failed to fetch habit');
    }

    if (!habit) {
      throw new Error('Habit not found');
    }

    return habit;
  }

  // habit update karo
  async updateHabit(habitId, userId, updates) {
    // pehle check karo ki habit exist karta hai aur user ka hai
    await this.getHabitById(habitId, userId);

    // frequency validate karo agar update ho raha hai
    if (updates.frequency && !isValidFrequency(updates.frequency)) {
      throw new Error('Frequency must be either "daily" or "weekly"');
    }

    const { data: habit, error } = await supabase
      .from('habits')
      .update(updates)
      .eq('id', habitId)
      .eq('user_id', userId)
      .select('*')
      .single();

    if (error) {
      throw new Error('Failed to update habit');
    }

    return habit;
  }

  // habit delete karo
  async deleteHabit(habitId, userId) {
    // pehle check karo ki habit exist karta hai aur user ka hai
    await this.getHabitById(habitId, userId);

    const { error } = await supabase
      .from('habits')
      .delete()
      .eq('id', habitId)
      .eq('user_id', userId);

    if (error) {
      throw new Error('Failed to delete habit');
    }

    return { message: 'Habit deleted successfully' };
  }
}

module.exports = new HabitService();
