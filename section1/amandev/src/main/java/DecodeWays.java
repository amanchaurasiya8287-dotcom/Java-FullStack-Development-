public class DecodeWays {
    public static int ways(int i, String s){
        if(i==s.length()) return 1;
        if(s.charAt(i)=='0') return 0;
        int oneStep=0;
        if(i<s.length()){
            oneStep=1+ways(i+1,s);
        }
        int twoStep=0;
        if(i<s.length()-1){
            twoStep=1+ways(i+2,s);
        }

        return oneStep+twoStep;
    }
    public static void main(String [] args) {
        String s="12";
        int n=ways(0,s);
        System.out.println(n);
    }
}
