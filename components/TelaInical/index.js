import { View, Text, Pressable , ScrollView  , Image} from "react-native";
import imgHalo from '../../assets/jogo-1.png'
import imgcloud from '../../assets/xcloud-1.png'
import imgConsole from '../../assets/xcloud-2.png'
import imgLogo from '../../assets/logo.png'
import estilo from './estilo'

export default function TelaInicial({navigation}) {
    return(

<ScrollView style = {estilo.container}>
    <View>
        <Image style = {{ width:200 , height: 100 , margin:"auto" , marginTop:5}} source={imgLogo}/>
        <Text style = {{color:'white' , fontWeight:700 , fontSize:30, textAlign:'center'}}>XBOX</Text>
        <Text style = {{ color:'white' , textAlign:'center'}}>Xbox é uma marca de consoles criada pela Microsoft. <br></br>Toque nos cartões para conhecer.</Text>
    </View>

    <View style = {estilo.cards}>
       
        <Pressable onPress={() => navigation.navigate('Consoles')}> 
         <Image  style = {estilo.images} source={imgConsole}/>
        <Text style = {estilo.titulo}>Conheça os consoles</Text>
        </Pressable>
    </View>

    <View style = {estilo.cards}>
       
        <Pressable onPress={() => navigation.navigate('Jogos')}> 
             <Image  style = {estilo.images} source={imgHalo}/>
        <Text style = {estilo.titulo}>Conheça os jogos</Text>

        </Pressable>
    </View>

    <View style = {estilo.cards}>
        <Pressable onPress={() => navigation.navigate('Nuvem')}>
             <Image  style = {estilo.images} source={imgcloud}/>
        <Text style = {estilo.titulo}>Conheça o XCloud</Text>

         </Pressable>
    </View>
</ScrollView>



    );
}