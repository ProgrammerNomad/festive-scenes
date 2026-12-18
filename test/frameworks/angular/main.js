import "@angular/compiler";
import {Component,inject,ElementRef,DestroyRef,afterNextRender} from "@angular/core";
import {bootstrapApplication} from "@angular/platform-browser";
import {attach} from "../widget.js";
class App {
 constructor(){
 const host=inject(ElementRef).nativeElement, destroy=inject(DestroyRef);
 afterNextRender(()=>destroy.onDestroy(attach(host)));
 }
}
Component({standalone:true,selector:'app-root',template:''})(App);
bootstrapApplication(App);
