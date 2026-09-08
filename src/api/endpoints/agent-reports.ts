import client from '@/api/client'
import type {
  AgentLeaderboard,
  AgentReport,
  AgentReportsParams,
} from '@/types/agent-report'

interface LeaderboardResponse {
  message: string
  leaderboard: AgentLeaderboard['items']
}

interface AgentReportResponse {
  message: string
  report: AgentReport
}

export const agentReportsApi = {
  getAll: async (params?: AgentReportsParams): Promise<AgentLeaderboard> => {
    const response = await client.get<never, LeaderboardResponse>('/agents/reports', {
      params,
    })
    return {
      items: response.leaderboard,
      page: 1,
      limit: response.leaderboard.length,
      total: response.leaderboard.length,
    }
  },

  getOne: async (
    staffId: string,
    params?: AgentReportsParams,
  ): Promise<AgentReport> => {
    const response = await client.get<never, AgentReportResponse>(
      `/agents/reports/${staffId}`,
      { params },
    )
    return response.report
  },
}
