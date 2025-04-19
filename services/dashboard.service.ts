import { MessageResponse } from "@/models/auth";
import { DashboardData, DatabaseInfo, DatabaseResponse } from "@/models/dashboard";
import { apiService } from "./api.service";

class DashboardService {
  
  private endpointget = `apiDCDboardCards`;
  private endpointgetdb = 'apiDCDboardDBCards';
  private apiService: string | undefined;  

  async getDataSource(): Promise<DashboardData> {
    try {
      const response = await apiService.get<DashboardData>(
        `${this.endpointget}`
      );
      return response;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }

  async getDatabaseData(): Promise<DatabaseInfo[]> {
    try {
      const response = await apiService.get<DatabaseInfo[]>(
        `${this.endpointgetdb}`
      );
      return response;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }


//   // Permissions API functions
//   permissionsApi = {
//     getPermissions: (groupId) =>
//       api.get(`/apiAppPermissions?groupid=${groupId}`),
//   };
}

export const dashboardService = new DashboardService();
