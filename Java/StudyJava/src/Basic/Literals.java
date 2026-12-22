package Basic;

public class Literals {
    static void main() {
        byte num = 0b101; // after 0b means its binary number 101 is 5
        byte num2 = 126; // can't exceed more than -128 to 127
        byte num3 = 06; // for octal range(0 - 7) 0 before number makes it octal number
        byte num4 = 0xF; // 0x is written to write hexadecimal number range(0 -15) or A-F
        long num5 = 23_342_322; // underscore will be ignored by compiler for better formatting
        System.out.println(num5);

        float fl = 0.7f;
        double db = 54.254234;
        System.out.printf("%.20f%n", fl); // to print upto 20 digits works only with printf
        System.out.println(db);
        String val = " hello";
        String[] vall = {"hello world"};
        int value = 1424523;
        byte byteValue;
        byteValue = (byte) value;
        System.out.println(byteValue);
    }
}