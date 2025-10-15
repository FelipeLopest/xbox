import { View, Text, Pressable , ScrollView  , Image} from "react-native";
import imgHalo from '../../assets/jogo-1.png'
import imgcloud from '../../assets/xcloud-1.png'
import imgConsole from '../../assets/xcloud-2.png'
import imgLogo from '../../assets/logo.png'

export default function TelaInicial() {
    return(

<ScrollView>
    <View>
        <Image source={imgLogo}/>
        <Text>XBox</Text>
        <Text>Xbox é uma marca de consoles criada pela Microsoft. Toque nos cartões para conhecer.</Text>
    </View>

    <View>
        <Image source={imgConsole}/>
        <Text></Text>
        <Pressable onPress={() => navigator.navigate('Consoles')}/>
    </View>
</ScrollView>



    );
}