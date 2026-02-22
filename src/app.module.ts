import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PresetsModule } from './presets/presets.module';
import { RatingsModule } from './ratings/ratings.module';
import { FavoritesModule } from './favorites/favorites.module';
import { CollectionsModule } from './collections/collections.module';
import { TagsModule } from './tags/tags.module';

@Module({
  imports: [
    UsersModule,
    AuthModule,
    PresetsModule,
    RatingsModule,
    FavoritesModule,
    CollectionsModule,
    TagsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
