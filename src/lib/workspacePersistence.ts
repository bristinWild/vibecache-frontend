import { ActivityLog, Project } from '../types';
import { supabase } from '../auth';

export async function loadWorkspace(userId: string): Promise<{ projects: Project[]; activities: ActivityLog[] }> {
  if (!supabase) return { projects: [], activities: [] };
  const [{ data: projectRows, error: projectError }, { data: activityRows, error: activityError }] = await Promise.all([
    supabase.from('workspace_projects').select('project').eq('user_id', userId).order('updated_at', { ascending: false }),
    supabase.from('workspace_activity_logs').select('activity').eq('user_id', userId).order('created_at', { ascending: false }),
  ]);
  if (projectError) throw projectError;
  if (activityError) throw activityError;
  return {
    projects: (projectRows ?? []).map(row => row.project as Project),
    activities: (activityRows ?? []).map(row => row.activity as ActivityLog),
  };
}

export async function saveProject(userId: string, project: Project): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('workspace_projects').upsert({ id: project.id, user_id: userId, project, updated_at: new Date().toISOString() });
  if (error) throw error;
}

export async function deleteProject(userId: string, projectId: string): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('workspace_projects').delete().eq('user_id', userId).eq('id', projectId);
  if (error) throw error;
}

export async function saveActivity(userId: string, activity: ActivityLog): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase.from('workspace_activity_logs').upsert({ id: activity.id, user_id: userId, activity, created_at: activity.timestamp });
  if (error) throw error;
}
