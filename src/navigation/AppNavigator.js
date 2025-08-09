import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector } from 'react-redux';

// Auth Screens
import LoginScreen from '../screens/Auth/LoginScreen';
import SignupScreen from '../screens/Auth/SignupScreen';

// Parent Screens
import ParentDashboardScreen from '../screens/Parent/ParentDashboardScreen';
import PostBookingScreen from '../screens/Parent/PostBookingScreen';
import BookingDetailScreen from '../screens/Parent/BookingDetailScreen';
import SitterProfileViewScreen from '../screens/Parent/SitterProfileViewScreen';
import PaymentScreen from '../screens/Parent/PaymentScreen';
import ReviewScreen from '../screens/Parent/ReviewScreen';
import ParentAccountSettingsScreen from '../screens/Parent/ParentAccountSettingsScreen';

// Sitter Screens
import SitterDashboardScreen from '../screens/Sitter/SitterDashboardScreen';
import SitDetailsScreen from '../screens/Sitter/SitDetailsScreen';
import SitterProfilePageScreen from '../screens/Sitter/SitterProfilePageScreen';
import EarningsSummaryScreen from '../screens/Sitter/EarningsSummaryScreen';
import ParentReviewHistoryScreen from '../screens/Sitter/ParentReviewHistoryScreen';
import SitterApplicationScreen from '../screens/Sitter/SitterApplicationScreen';
import SitterAccountSettingsScreen from '../screens/Sitter/SitterAccountSettingsScreen';

// Admin Screens
import AdminDashboardScreen from '../screens/Admin/AdminDashboardScreen';
import UserManagementScreen from '../screens/Admin/UserManagementScreen';
import SitterApplicationsScreen from '../screens/Admin/SitterApplicationsScreen';
import BookingsManagementScreen from '../screens/Admin/BookingsManagementScreen';
import ComplaintsReviewsScreen from '../screens/Admin/ComplaintsReviewsScreen';
import ExportsReportsScreen from '../screens/Admin/ExportsReportsScreen';
import NotificationsPanelScreen from '../screens/Admin/NotificationsPanelScreen';

const Stack = createStackNavigator();

const AuthStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);

const ParentStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="ParentDashboard" component={ParentDashboardScreen} />
    <Stack.Screen name="PostBooking" component={PostBookingScreen} />
    <Stack.Screen name="BookingDetail" component={BookingDetailScreen} />
    <Stack.Screen name="SitterProfileView" component={SitterProfileViewScreen} />
    <Stack.Screen name="Payment" component={PaymentScreen} />
    <Stack.Screen name="Review" component={ReviewScreen} />
    <Stack.Screen name="ParentAccountSettings" component={ParentAccountSettingsScreen} />
  </Stack.Navigator>
);

const SitterStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="SitterDashboard" component={SitterDashboardScreen} />
    <Stack.Screen name="SitDetails" component={SitDetailsScreen} />
    <Stack.Screen name="SitterProfilePage" component={SitterProfilePageScreen} />
    <Stack.Screen name="EarningsSummary" component={EarningsSummaryScreen} />
    <Stack.Screen name="ParentReviewHistory" component={ParentReviewHistoryScreen} />
    <Stack.Screen name="SitterApplication" component={SitterApplicationScreen} />
    <Stack.Screen name="SitterAccountSettings" component={SitterAccountSettingsScreen} />
  </Stack.Navigator>
);

const AdminStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
    <Stack.Screen name="UserManagement" component={UserManagementScreen} />
    <Stack.Screen name="SitterApplications" component={SitterApplicationsScreen} />
    <Stack.Screen name="BookingsManagement" component={BookingsManagementScreen} />
    <Stack.Screen name="ComplaintsReviews" component={ComplaintsReviewsScreen} />
    <Stack.Screen name="ExportsReports" component={ExportsReportsScreen} />
    <Stack.Screen name="NotificationsPanel" component={NotificationsPanelScreen} />
  </Stack.Navigator>
);

const AppNavigator = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {isAuthenticated ? (
          user?.role === 'parent' ? (
            <Stack.Screen name="Parent" component={ParentStack} options={{ headerShown: false }} />
          ) : user?.role === 'sitter' ? (
            <Stack.Screen name="Sitter" component={SitterStack} options={{ headerShown: false }} />
          ) : user?.role === 'admin' ? (
            <Stack.Screen name="Admin" component={AdminStack} options={{ headerShown: false }} />
          ) : (
            // Default for authenticated users without a specific role (shouldn't happen with proper setup)
            <Stack.Screen name="Auth" component={AuthStack} options={{ headerShown: false }} />
          )
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

