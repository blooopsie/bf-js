/*Python equivalent for reference:
mem = [0]
code = input()
ptr = 0
insptr = 0
def left():
    global ptr
    
    if ptr == 0:
        mem.insert(0, 0)
    else:
        ptr -= 1
def right():
    global ptr
    
    if ptr == len(mem) - 1:
        mem.append(0)
    else:
        pass
    ptr += 1
def inc():
    mem[ptr] = (mem[ptr] + 1) % 256
def dec():
    mem[ptr] = (mem[ptr] - 1) % 256
def inp():
    mem[ptr] = ord(input("Enter a character: "))
def outp():
    print(chr(mem[ptr]), end = "")
def jmp():
    global insptr

    n = code
    depth = 0

    depth_list = []

    for x in n:
        if x == "[":
            depth += 1
            depth_list.append(depth)
        elif x == "]":
            depth -= 1
            depth_list.append(depth)
        else:
            depth_list.append(depth)

    this_ptr = insptr
    this_depth = depth_list[this_ptr]

    if n[this_ptr] == "[":
        while this_ptr > 0:
            this_ptr += 1
            if n[this_ptr] == "]" and depth_list[this_ptr] == this_depth - 1:
                insptr = this_ptr
                break
    elif n[this_ptr] == "]":
        while this_ptr > 0:
            this_ptr -= 1
            if n[this_ptr] == "[" and depth_list[this_ptr] == this_depth + 1:
                insptr = this_ptr
                break
while insptr != len(code):
    cmd = code[insptr]
    if cmd == ">":
        right()
    elif cmd == "<":
        left()
    elif cmd == "+":
        inc()
    elif cmd == "-":
        dec()
    elif cmd == ".":
        outp()
    elif cmd == ",":
        inp()
    elif cmd == "[":
        if mem[ptr] == 0:
            jmp()
    elif cmd == "]":
        if mem[ptr] != 0:
            jmp()
    else:
        pass
    insptr += 1
*/
let mem = [0];
let code = prompt();
let ptr = 0;
let insptr = 0;
function match_sq(str, index) {
    let depth = 0;
    let d_li = [];
    for (const char of str) {
        if (char == "[") {
            depth += 1;
            d_li.push(depth);
        } else if (char == "]") {
            depth -= 1;
            d_li.push(depth);
        } else {
            d_li.push(depth);
        }
    }
function trueMod(a, b) {
    return ((a % b) + b) % b;
}
function left() {
    if (ptr === 0) {
        mem.toSpliced(0, 0, 0);
    } else {
        mem -= 1;
    }
}
function right() {
    if (ptr == mem.length - 1) {
        mem.push(0);
    } else {
    }
    ptr += 1;
}
function inc() {
    mem[ptr] = trueMod(mem[ptr] + 1, 256);
}
function dec() {
    mem[ptr] = trueMod(mem[ptr] - 1, 256);
}
function inp() {
    mem[ptr] = prompt().charCodeAt(0);
}
function outp() {
    process.stdout.write(String.fromCharCode(mem[ptr]));
}
/* WIP */
