import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { UserScreen } from "../../screens'/userList/user-list-screen";
import UserDataScreen from "../../commponet/UserDataScreen/UserDataScreen";



const stack=createNativeStackNavigator();

export function RootNavigation() {
    return(
<stack.Navigator
screenOptions={{headerShown:false,}}>

    <stack.Screen name="user" component={UserScreen} />
     <stack.Screen name="userDaat" component={UserDataScreen} />

</stack.Navigator>
    )
}