const supabase = require('../config/database');

class TrackingService {
  // habit ko aaj ke liye complete mark karo
  async trackHabit(habitId, userId) {
    // pehle verify karo ki habit user ka hai
    const { data: habit, error: habitError } = await supabase
      .from('habits')
      .select('id')
      .eq('id', habitId)
      .eq('user_id', userId)
      .maybeSingle();

    if (habitError || !habit) {
      throw new Error('Habit not found');
    }

    // aaj ki date nikalo
    const today = new Date().toISOString().split('T')[0];

    // check karo ki aaj already track to nahi kiya
    const { data: existing } = await supabase
      .from('tracking_logs')
      .select('id')
      .eq('habit_id', habitId)
      .eq('completed_date', today)
      .maybeSingle();

    if (existing) {
      throw new Error('Habit already tracked for today');
    }

    // tracking log create karo
    const { data: log, error } = await supabase
      .from('tracking_logs')
      .insert([{
        habit_id: habitId,
        completed_date: today
      }])
      .select('*')
      .single();

    if (error) {
      throw new Error('Failed to track habit');
    }

    return log;
  }

  // last 7 days ka history nikalo
  async getHabitHistory(habitId, userId) {
    // verify karo ki habit user ka hai
    const { data: habit, error: habitError } = await supabase
      .from('habits')
      .select('id, title')
      .eq('id', habitId)
      .eq('user_id', userId)
      .maybeSingle();

    if (habitError || !habit) {
      throw new Error('Habit not found');
    }

    // 7 days pehle ki date calculate karo
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const startDate = sevenDaysAgo.toISOString().split('T')[0];

    // tracking logs fetch karo
    const { data: logs, error } = await supabase
      .from('tracking_logs')
      .select('*')
      .eq('habit_id', habitId)
      .gte('completed_date', startDate)
      .order('completed_date', { ascending: false });

    if (error) {
      throw new Error('Failed to fetch habit history');
    }

    // streak calculate karo
    const streak = this.calculateStreak(logs);

    return {
      habit: habit.title,
      history: logs,
      currentStreak: streak
    };
  }

  // consecutive days ka streak calculate karo
  calculateStreak(logs) {
    if (!logs || logs.length === 0) {
      return 0;
    }

    // dates ko sort karo (newest first)
    const sortedDates = logs
      .map(log => new Date(log.completed_date))
      .sort((a, b) => b - a);

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // check karo aaj ya kal complete hua hai
    const lastCompletion = sortedDates[0];
    lastCompletion.setHours(0, 0, 0, 0);

    const daysDiff = Math.floor((today - lastCompletion) / (1000 * 60 * 60 * 24));

    // agar 2 din se zyada gap hai to streak 0
    if (daysDiff > 1) {
      return 0;
    }

    // consecutive days count karo
    let currentDate = sortedDates[0];
    for (let i = 0; i < sortedDates.length; i++) {
      const logDate = sortedDates[i];

      if (i === 0) {
        streak = 1;
      } else {
        const diff = Math.floor((currentDate - logDate) / (1000 * 60 * 60 * 24));

        if (diff === 1) {
          streak++;
          currentDate = logDate;
        } else {
          break;
        }
      }
    }

    return streak;
  }
}

module.exports = new TrackingService();
