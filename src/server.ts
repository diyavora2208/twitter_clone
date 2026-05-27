import express, {NextFunction, Request, Response} from 'express';
import session from 'express-session';
import { env } from './config/index';
import path from 'path';
import flash from 'connect-flash';
import { checkDbConnection } from './utils/dbChecks';
import { buildApiRouter } from './modules/routes';
import passport from 'passport';
import cookieParser from 'cookie-parser';
import methodOverride from 'method-override';
import './config/jwtPassport';
const app = express();
const port = env.PORT;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "uploads")));
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(methodOverride("_method"));

app.use(cookieParser());
app.use(passport.initialize());

//check database connection
checkDbConnection();

//session initialization
app.use(session({
    secret: 'my-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {secure: false}
}));

app.use(flash());

app.use((req: Request, res: Response, next: NextFunction) => {
    res.locals.error = req.flash("error");
    const formData = req.flash("formData");
    res.locals.formData = formData.length > 0 ? formData[0] : {};
    res.locals.success = req.flash("success");
    next();
});

app.use("/api", buildApiRouter());

app.locals.formatTimeAgo = (date: string | Date | number, timezone: string): string => {
    const now = new Date();
    const dateFormat = new Date(date);

    const diffInSeconds = Math.floor((now.getTime() - dateFormat.getTime())/1000);
    const minutes = 60;
    const hours = minutes * 60;
    const day = hours * 24;

    if(diffInSeconds < minutes) return "just now";
    if(diffInSeconds < hours) return Math.floor(diffInSeconds / minutes) + "m ago";
    if(diffInSeconds < day) return Math.floor(diffInSeconds / hours) + "h ago";
    if(diffInSeconds < day*2) return "yesterday";

    return dateFormat.toLocaleDateString("en-US", {timeZone: timezone, month: "long", day: "numeric",});
}

app.get("/", (req: Request, res: Response)=>{
    res.render("home");
});

app.listen(port, ()=>{
    console.log(`server is running on http://localhost:${port}`);
});


